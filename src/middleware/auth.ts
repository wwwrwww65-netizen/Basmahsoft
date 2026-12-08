import { NextFunction, Request, Response } from 'express';
import { DecodedIdToken } from 'firebase-admin/auth';
import { adminAuth } from '../lib/firebase-admin.ts';
import { getOrCreateAdminUser, UserRecord } from '../db/repository.ts';

export type AdminRole = 'super_admin' | 'admin' | 'editor' | 'sales' | 'analyst';

export interface AuthRequest extends Request {
  firebaseUser?: DecodedIdToken;
  dbUser?: UserRecord;
}

export const requireAuth = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'غير مصرح: يرجى تسجيل الدخول أولاً.' });
  }

  const token = authHeader.slice('Bearer '.length).trim();
  if (!token) {
    return res.status(401).json({ error: 'غير مصرح: رمز المصادقة مفقود.' });
  }

  try {
    const decodedToken = await adminAuth.verifyIdToken(token);
    req.firebaseUser = decodedToken;

    const dbUser = await getOrCreateAdminUser({
      uid: decodedToken.uid,
      email: decodedToken.email || '',
      displayName: decodedToken.name || null,
      photoUrl: decodedToken.picture || null,
    });

    if (!dbUser.isActive) {
      return res.status(403).json({ error: 'هذا الحساب معطّل حالياً. تواصل مع المشرف الأعلى.' });
    }

    req.dbUser = dbUser;
    return next();
  } catch (error) {
    console.error('Auth verification failed:', error);
    return res.status(401).json({ error: 'انتهت الجلسة أو رمز التحقق غير صالح.' });
  }
};

export const requireRole = (allowedRoles: AdminRole[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    const role = req.dbUser?.role as AdminRole | undefined;
    if (!role || !allowedRoles.includes(role)) {
      return res.status(403).json({
        error: 'ليس لديك الصلاحية الكافية لتنفيذ هذا الإجراء.',
      });
    }
    return next();
  };
};
