import { Request, Response, NextFunction } from 'express';
import { supabase } from '../../config/supabase';
import { TaskSchema, UpdateTaskSchema } from './task.schema';

export const getTasks = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { data, error } = await supabase.from('tasks').select('*');
    if (error) throw { status: 500, message: error.message };
    res.status(200).json(data);
  } catch (error) {
    next(error);
  }
};

export const getTaskById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { data, error } = await supabase.from('tasks').select('*').eq('id', id).single();
    if (error) throw { status: 404, message: 'Tarefa não encontrada' };
    res.status(200).json(data);
  } catch (error) {
    next(error);
  }
};

export const createTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validatedData = TaskSchema.parse(req.body);
    const { data, error } = await supabase.from('tasks').insert([validatedData]).select().single();
    if (error) throw { status: 400, message: error.message };
    res.status(201).json(data);
  } catch (error: any) {
    if (error.name === 'ZodError') return next({ status: 400, message: 'Erro de validação', details: error.errors });
    next(error);
  }
};

export const updateTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const validatedData = UpdateTaskSchema.parse(req.body);
    const { data, error } = await supabase.from('tasks').update(validatedData).eq('id', id).select().single();
    if (error) throw { status: 400, message: error.message };
    if (!data) throw { status: 404, message: 'Tarefa não encontrada' };
    res.status(200).json(data);
  } catch (error: any) {
    if (error.name === 'ZodError') return next({ status: 400, message: 'Erro de validação', details: error.errors });
    next(error);
  }
};

export const deleteTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { error, count } = await supabase.from('tasks').delete({ count: 'exact' }).eq('id', id);
    if (error) throw { status: 400, message: error.message };
    if (count === 0) throw { status: 404, message: 'Tarefa não encontrada' };
    res.status(200).json({ message: 'Tarefa deletada com sucesso' });
  } catch (error) {
    next(error);
  }
};
