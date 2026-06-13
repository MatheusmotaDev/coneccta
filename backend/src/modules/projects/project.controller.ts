import { Request, Response, NextFunction } from 'express';
import { ProjectSchema, UpdateProjectSchema } from './project.schema';

export const getProjects = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { workspace_id } = req.query;
    if (!workspace_id) return res.status(400).json({ message: 'workspace_id é obrigatório' });

    const { data, error } = await req.supabase.from('projects').select('*').eq('workspace_id', workspace_id);
    if (error) throw { status: 500, message: error.message };
    res.status(200).json(data);
  } catch (error) {
    next(error);
  }
};

export const getProjectById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { data, error } = await req.supabase.from('projects').select('*, project_members(users(*))').eq('id', id).single();
    if (error) throw { status: 404, message: 'Projeto não encontrado' };
    res.status(200).json(data);
  } catch (error) {
    next(error);
  }
};

export const createProject = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validatedData = ProjectSchema.parse(req.body);
    const { data, error } = await req.supabase.from('projects').insert([validatedData]).select().single();
    if (error) throw { status: 400, message: error.message };
    res.status(201).json(data);
  } catch (error: any) {
    if (error.name === 'ZodError') return next({ status: 400, message: 'Erro de validação', details: error.errors });
    next(error);
  }
};

export const updateProject = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const validatedData = UpdateProjectSchema.parse(req.body);
    const { data, error } = await req.supabase.from('projects').update(validatedData).eq('id', id).select().single();
    if (error) throw { status: 400, message: error.message };
    if (!data) throw { status: 404, message: 'Projeto não encontrado' };
    res.status(200).json(data);
  } catch (error: any) {
    if (error.name === 'ZodError') return next({ status: 400, message: 'Erro de validação', details: error.errors });
    next(error);
  }
};

export const deleteProject = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { error, count } = await req.supabase.from('projects').delete({ count: 'exact' }).eq('id', id);
    if (error) throw { status: 400, message: error.message };
    if (count === 0) throw { status: 404, message: 'Projeto não encontrado' };
    res.status(200).json({ message: 'Projeto deletado com sucesso' });
  } catch (error) {
    next(error);
  }
};

export const getProjectStages = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { data, error } = await req.supabase.from('stages').select('*').eq('projeto_id', id);
    if (error) throw { status: 500, message: error.message };
    res.status(200).json(data);
  } catch (error) {
    next(error);
  }
};
