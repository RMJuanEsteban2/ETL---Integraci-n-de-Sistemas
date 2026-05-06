import { Application, Request, Response } from 'express';
import { usersService } from '../services/users.service';

class UsersController {
  registerRoutes(app: Application): void {
    app.post('/api/users', async (req: Request, res: Response): Promise<void> => {
      try {
        const user = await usersService.create(req.body);
        res.status(201).json({
          ok: true,
          message: 'Usuario creado exitosamente',
          data: user,
        });
      } catch (error) {
        const detail = error instanceof Error ? error.message : 'Error no controlado';
        res.status(400).json({
          ok: false,
          message: 'Error al crear usuario',
          error: detail,
        });
      }
    });

    app.get('/api/users', async (_req: Request, res: Response): Promise<void> => {
      try {
        const users = await usersService.findAll();
        res.status(200).json({
          ok: true,
          data: users,
        });
      } catch (error) {
        const detail = error instanceof Error ? error.message : 'Error no controlado';
        res.status(500).json({
          ok: false,
          message: 'Error al listar usuarios',
          error: detail,
        });
      }
    });

    app.get('/api/users/:id', async (req: Request, res: Response): Promise<void> => {
      try {
        const userId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        const user = await usersService.findById(userId);

        if (!user) {
          res.status(404).json({
            ok: false,
            message: 'Usuario no encontrado',
          });
          return;
        }

        res.status(200).json({
          ok: true,
          data: user,
        });
      } catch (error) {
        const detail = error instanceof Error ? error.message : 'Error no controlado';
        res.status(400).json({
          ok: false,
          message: 'ID invalido',
          error: detail,
        });
      }
    });

    app.put('/api/users/:id', async (req: Request, res: Response): Promise<void> => {
      try {
        const userId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        const updatedUser = await usersService.update(userId, req.body);

        if (!updatedUser) {
          res.status(404).json({
            ok: false,
            message: 'Usuario no encontrado',
          });
          return;
        }

        res.status(200).json({
          ok: true,
          message: 'Usuario actualizado',
          data: updatedUser,
        });
      } catch (error) {
        const detail = error instanceof Error ? error.message : 'Error no controlado';
        res.status(400).json({
          ok: false,
          message: 'Error al actualizar usuario',
          error: detail,
        });
      }
    });

    app.patch('/api/users/:id', async (req: Request, res: Response): Promise<void> => {
      try {
        const userId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        const updatedUser = await usersService.update(userId, req.body);

        if (!updatedUser) {
          res.status(404).json({
            ok: false,
            message: 'Usuario no encontrado',
          });
          return;
        }

        res.status(200).json({
          ok: true,
          message: 'Usuario actualizado',
          data: updatedUser,
        });
      } catch (error) {
        const detail = error instanceof Error ? error.message : 'Error no controlado';
        res.status(400).json({
          ok: false,
          message: 'Error al actualizar usuario',
          error: detail,
        });
      }
    });

    app.delete('/api/users/:id', async (req: Request, res: Response): Promise<void> => {
      try {
        const userId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        const deletedUser = await usersService.remove(userId);

        if (!deletedUser) {
          res.status(404).json({
            ok: false,
            message: 'Usuario no encontrado',
          });
          return;
        }

        res.status(200).json({
          ok: true,
          message: 'Usuario eliminado exitosamente',
        });
      } catch (error) {
        const detail = error instanceof Error ? error.message : 'Error no controlado';
        res.status(400).json({
          ok: false,
          message: 'Error al eliminar usuario',
          error: detail,
        });
      }
    });
  }
}

export const usersController = new UsersController();
