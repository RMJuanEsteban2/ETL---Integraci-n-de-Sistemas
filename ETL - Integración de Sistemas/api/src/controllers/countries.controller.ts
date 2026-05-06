import { Application, Request, Response } from 'express';
import { countriesService } from '../services/countries.service';

class CountriesController {
  registerRoutes(app: Application): void {
    app.post('/api/countries', async (req: Request, res: Response): Promise<void> => {
      try {
        const country = await countriesService.create(req.body);
        res.status(201).json({
          ok: true,
          message: 'Pais creado exitosamente',
          data: country,
        });
      } catch (error) {
        const detail = error instanceof Error ? error.message : 'Error no controlado';
        res.status(400).json({
          ok: false,
          message: 'Error al crear pais',
          error: detail,
        });
      }
    });

    app.get('/api/countries', async (_req: Request, res: Response): Promise<void> => {
      try {
        const countries = await countriesService.findAll();
        res.status(200).json({
          ok: true,
          data: countries,
        });
      } catch (error) {
        const detail = error instanceof Error ? error.message : 'Error no controlado';
        res.status(500).json({
          ok: false,
          message: 'Error al listar paises',
          error: detail,
        });
      }
    });

    app.put('/api/countries/:id', async (req: Request, res: Response): Promise<void> => {
      try {
        const countryId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        const updatedCountry = await countriesService.update(countryId, req.body);

        if (!updatedCountry) {
          res.status(404).json({
            ok: false,
            message: 'Pais no encontrado',
          });
          return;
        }

        res.status(200).json({
          ok: true,
          message: 'Pais actualizado',
          data: updatedCountry,
        });
      } catch (error) {
        const detail = error instanceof Error ? error.message : 'Error no controlado';
        res.status(400).json({
          ok: false,
          message: 'Error al actualizar pais',
          error: detail,
        });
      }
    });

    app.patch('/api/countries/:id', async (req: Request, res: Response): Promise<void> => {
      try {
        const countryId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        const updatedCountry = await countriesService.update(countryId, req.body);

        if (!updatedCountry) {
          res.status(404).json({
            ok: false,
            message: 'Pais no encontrado',
          });
          return;
        }

        res.status(200).json({
          ok: true,
          message: 'Pais actualizado',
          data: updatedCountry,
        });
      } catch (error) {
        const detail = error instanceof Error ? error.message : 'Error no controlado';
        res.status(400).json({
          ok: false,
          message: 'Error al actualizar pais',
          error: detail,
        });
      }
    });

    app.delete('/api/countries/:id', async (req: Request, res: Response): Promise<void> => {
      try {
        const countryId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        const deletedCountry = await countriesService.remove(countryId);

        if (!deletedCountry) {
          res.status(404).json({
            ok: false,
            message: 'Pais no encontrado',
          });
          return;
        }

        res.status(200).json({
          ok: true,
          message: 'Pais eliminado',
        });
      } catch (error) {
        const detail = error instanceof Error ? error.message : 'Error no controlado';
        res.status(400).json({
          ok: false,
          message: 'Error al eliminar pais',
          error: detail,
        });
      }
    });
  }
}

export const countriesController = new CountriesController();
