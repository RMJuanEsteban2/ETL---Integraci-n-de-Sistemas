import { Country, ICountry } from '../models/country.model';

export class CountriesService {
  async create(countryData: Partial<ICountry>): Promise<ICountry> {
    const country = new Country(countryData);
    return country.save();
  }

  async findAll(): Promise<ICountry[]> {
    return Country.find().sort({ name: 1 });
  }

  async update(id: string, countryData: Partial<ICountry>): Promise<ICountry | null> {
    return Country.findByIdAndUpdate(id, countryData, {
      new: true,
      runValidators: true,
    });
  }

  async remove(id: string): Promise<ICountry | null> {
    return Country.findByIdAndDelete(id);
  }
}

export const countriesService = new CountriesService();
