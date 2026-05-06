import { City, ICity } from '../models/city.model';

export class CitiesService {
  async create(cityData: Partial<ICity>): Promise<ICity> {
    const city = new City(cityData);
    return city.save();
  }

  async findAll(): Promise<ICity[]> {
    return City.find().populate('countryId', 'name code').sort({ name: 1 });
  }

  async update(id: string, cityData: Partial<ICity>): Promise<ICity | null> {
    return City.findByIdAndUpdate(id, cityData, {
      new: true,
      runValidators: true,
    });
  }

  async remove(id: string): Promise<ICity | null> {
    return City.findByIdAndDelete(id);
  }
}

export const citiesService = new CitiesService();
