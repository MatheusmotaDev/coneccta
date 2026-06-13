import { Request, Response, NextFunction } from 'express';
import { supabase } from '../../config/supabase';
import { DeliverableSchema, UpdateDeliverableSchema } from './deliverable.schema';

export const getDeliverables = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { data, error } = await supabase.from('deliverables').select('*');
    if (error) throw { status: 500, message: error.message };
    res.status(200).json(data);
  } catch (error) {
    next(error);
  }
};

export const getDeliverableById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { data, error } = await supabase.from('deliverables').select('*').eq('id', id).single();
    if (error) throw { status: 404, message: 'Entrega não encontrada' };
    res.status(200).json(data);
  } catch (error) {
    next(error);
  }
};

export const createDeliverable = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validatedData = DeliverableSchema.parse(req.body);
    const { data, error } = await supabase.from('deliverables').insert([validatedData]).select().single();
    if (error) throw { status: 400, message: error.message };
    res.status(201).json(data);
  } catch (error: any) {
    if (error.name === 'ZodError') return next({ status: 400, message: 'Erro de validação', details: error.errors });
    next(error);
  }
};

export const updateDeliverable = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const validatedData = UpdateDeliverableSchema.parse(req.body);
    const { data, error } = await supabase.from('deliverables').update(validatedData).eq('id', id).select().single();
    if (error) throw { status: 400, message: error.message };
    if (!data) throw { status: 404, message: 'Entrega não encontrada' };
    res.status(200).json(data);
  } catch (error: any) {
    if (error.name === 'ZodError') return next({ status: 400, message: 'Erro de validação', details: error.errors });
    next(error);
  }
};

export const deleteDeliverable = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { error, count } = await supabase.from('deliverables').delete({ count: 'exact' }).eq('id', id);
    if (error) throw { status: 400, message: error.message };
    if (count === 0) throw { status: 404, message: 'Entrega não encontrada' };
    res.status(200).json({ message: 'Entrega deletada com sucesso' });
  } catch (error) {
    next(error);
  }
};
