import { Request, Response, NextFunction } from 'express';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseKey = process.env.SUPABASE_KEY || ''; // Anon Key

// Extendendo o Request do Express para incluir o supabase client tipado (any para facilitar)
declare global {
  namespace Express {
    interface Request {
      supabase: any;
      user: any;
    }
  }
}

export const requireAuth = async (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ message: 'Token não fornecido' });
  }

  const token = authHeader.replace('Bearer ', '');

  try {
    // Cria um client do Supabase usando o token do usuário para que o RLS seja aplicado
    const userClient = createClient(supabaseUrl, supabaseKey, {
      global: {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    });

    const { data: { user }, error } = await userClient.auth.getUser();

    if (error || !user) {
      return res.status(401).json({ message: 'Token inválido ou expirado' });
    }

    req.user = user;
    req.supabase = userClient; // Controllers devem usar req.supabase em vez do client global
    next();
  } catch (err) {
    return res.status(500).json({ message: 'Erro na autenticação' });
  }
};
