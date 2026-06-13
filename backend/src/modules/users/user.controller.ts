import { Request, Response, NextFunction } from 'express';
import { supabase } from '../../config/supabase';
import { UserSchema, UpdateUserSchema } from './user.schema';

export const getUsers = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { data, error } = await supabase.from('users').select('*');
    if (error) throw { status: 500, message: error.message };
    res.status(200).json(data);
  } catch (error) {
    next(error);
  }
};

export const getUserById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { data, error } = await supabase.from('users').select('*').eq('id', id).single();
    if (error) throw { status: 404, message: 'Usuário não encontrado' };
    res.status(200).json(data);
  } catch (error) {
    next(error);
  }
};

export const createUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validatedData = UserSchema.parse(req.body);
    const { data, error } = await supabase.from('users').insert([validatedData]).select().single();
    if (error) throw { status: 400, message: error.message };
    res.status(201).json(data);
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return next({ status: 400, message: 'Erro de validação', details: error.errors });
    }
    next(error);
  }
};

export const updateUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const validatedData = UpdateUserSchema.parse(req.body);
    const { data, error } = await supabase.from('users').update(validatedData).eq('id', id).select().single();
    if (error) throw { status: 400, message: error.message };
    if (!data) throw { status: 404, message: 'Usuário não encontrado' };
    res.status(200).json(data);
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return next({ status: 400, message: 'Erro de validação', details: error.errors });
    }
    next(error);
  }
};

export const deleteUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { error, count } = await supabase.from('users').delete({ count: 'exact' }).eq('id', id);
    if (error) throw { status: 400, message: error.message };
    if (count === 0) throw { status: 404, message: 'Usuário não encontrado' };
    res.status(200).json({ message: 'Usuário deletado com sucesso' });
  } catch (error) {
    next(error);
  }
};
