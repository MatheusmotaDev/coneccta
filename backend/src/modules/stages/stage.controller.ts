import { Request, Response, NextFunction } from 'express';
import { supabase } from '../../config/supabase';
import { StageSchema, UpdateStageSchema } from './stage.schema';

export const getStages = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { data, error } = await supabase.from('stages').select('*');
    if (error) throw { status: 500, message: error.message };
    res.status(200).json(data);
  } catch (error) {
    next(error);
  }
};

export const getStageById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { data, error } = await supabase.from('stages').select('*').eq('id', id).single();
    if (error) throw { status: 404, message: 'Etapa não encontrada' };
    res.status(200).json(data);
  } catch (error) {
    next(error);
  }
};

export const createStage = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validatedData = StageSchema.parse(req.body);
    const { data, error } = await supabase.from('stages').insert([validatedData]).select().single();
    if (error) throw { status: 400, message: error.message };
    res.status(201).json(data);
  } catch (error: any) {
    if (error.name === 'ZodError') return next({ status: 400, message: 'Erro de validação', details: error.errors });
    next(error);
  }
};

export const updateStage = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const validatedData = UpdateStageSchema.parse(req.body);
    const { data, error } = await supabase.from('stages').update(validatedData).eq('id', id).select().single();
    if (error) throw { status: 400, message: error.message };
    if (!data) throw { status: 404, message: 'Etapa não encontrada' };
    res.status(200).json(data);
  } catch (error: any) {
    if (error.name === 'ZodError') return next({ status: 400, message: 'Erro de validação', details: error.errors });
    next(error);
  }
};

export const deleteStage = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { error, count } = await supabase.from('stages').delete({ count: 'exact' }).eq('id', id);
    if (error) throw { status: 400, message: error.message };
    if (count === 0) throw { status: 404, message: 'Etapa não encontrada' };
    res.status(200).json({ message: 'Etapa deletada com sucesso' });
  } catch (error) {
    next(error);
  }
};

export const getStageTasks = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { data, error } = await supabase.from('tasks').select('*').eq('etapa_id', id);
    if (error) throw { status: 500, message: error.message };
    res.status(200).json(data);
  } catch (error) {
    next(error);
  }
};
