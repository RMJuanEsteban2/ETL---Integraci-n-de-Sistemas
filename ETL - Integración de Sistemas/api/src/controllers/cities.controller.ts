import { Application, Request, Response } from 'express';
import { citiesService } from '../services/cities.service';

class CitiesController {
  registerRoutes(app: Application): void {
    app.post('/api/cities', async (req: Request, res: Response): Promise<void> => {
      try {
        const city = await citiesService.create(req.body);
        res.status(201).json({
          ok: true,
          message: 'Ciudad creada exitosamente',
          data: city,
        });
      } catch (error) {
        const detail = error instanceof Error ? error.message : 'Error no controlado';
        res.status(400).json({
          ok: false,
          message: 'Error al crear ciudad',
          error: detail,
        });
      }
    });

    app.get('/api/cities', async (_req: Request, res: Response): Promise<void> => {
      try {
        const cities = await citiesService.findAll();
        res.status(200).json({
          ok: true,
          data: cities,
        });
      } catch (error) {
        const detail = error instanceof Error ? error.message : 'Error no controlado';
        res.status(500).json({
          ok: false,
          message: 'Error al listar ciudades',
          error: detail,
        });
      }
    });

    app.put('/api/cities/:id', async (req: Request, res: Response): Promise<void> => {
      try {
        const cityId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        const updatedCity = await citiesService.update(cityId, req.body);

        if (!updatedCity) {
          res.status(404).json({
            ok: false,
            message: 'Ciudad no encontrada',
          });
          return;
        }

        res.status(200).json({
          ok: true,
          message: 'Ciudad actualizada',
          data: updatedCity,
        });
      } catch (error) {
        const detail = error instanceof Error ? error.message : 'Error no controlado';
        res.status(400).json({
          ok: false,
          message: 'Error al actualizar ciudad',
          error: detail,
        });
      }
    });

    app.patch('/api/cities/:id', async (req: Request, res: Response): Promise<void> => {
      try {
        const cityId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        const updatedCity = await citiesService.update(cityId, req.body);

        if (!updatedCity) {
          res.status(404).json({
            ok: false,
            message: 'Ciudad no encontrada',
          });
          return;
        }

        res.status(200).json({
          ok: true,
          message: 'Ciudad actualizada',
          data: updatedCity,
        });
      } catch (error) {
        const detail = error instanceof Error ? error.message : 'Error no controlado';
        res.status(400).json({
          ok: false,
          message: 'Error al actualizar ciudad',
          error: detail,
        });
      }
    });

    app.delete('/api/cities/:id', async (req: Request, res: Response): Promise<void> => {
      try {
        const cityId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        const deletedCity = await citiesService.remove(cityId);

        if (!deletedCity) {
          res.status(404).json({
            ok: false,
            message: 'Ciudad no encontrada',
          });
          return;
        }

        res.status(200).json({
          ok: true,
          message: 'Ciudad eliminada',
        });
      } catch (error) {
        const detail = error instanceof Error ? error.message : 'Error no controlado';
        res.status(400).json({
          ok: false,
          message: 'Error al eliminar ciudad',
          error: detail,
        });
      }
    });
  }
}

export const citiesController = new CitiesController();
