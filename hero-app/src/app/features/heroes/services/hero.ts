import { Injectable } from '@angular/core';
import { signal, WritableSignal, Signal } from '@angular/core';
import { CreateHero, Hero } from '../models/hero.model';
import { INITIAL_HEROES } from '../data/hero.data';
import { normalizeText } from '../../../shared/utils/string.utils';

@Injectable({
  providedIn: 'root',
})
export class HeroService {
  private heroes: WritableSignal<Hero[]> = signal(INITIAL_HEROES);

  public heroesList: Signal<Hero[]> = this.heroes.asReadonly();

  createHero(hero: CreateHero): Hero {
    const newHero: Hero = { ...hero, id: this.assignHeroId() };
    const heroAlreadyExists = this.heroesList().some((existingHero) =>
      this.isSameHeroName(existingHero, newHero),
    );

    if (heroAlreadyExists) throw new Error('Ya existe un héroe con ese nombre y nombre real');

    this.heroes.update((heroes) => [...heroes, newHero]);

    return newHero;
  }

  getHeroById(heroId: number): Hero {
    const hero = this.heroes().find((hero) => hero.id === heroId);
    if (!hero) throw new Error('No se encontró el Héroe');
    return hero;
  }

  filterHeroesByName(parcialName: string): Hero[] | [] {
    return this.heroes().filter((hero) =>
      normalizeText(hero.name).includes(normalizeText(parcialName)),
    );
  }

  getHeroes(): Hero[] {
    return this.heroes();
  }

  private assignHeroId(): number {
    const heroes = this.heroes();
    const maxId = heroes.length > 0 ? Math.max(...heroes.map((hero) => hero.id)) : 0;
    return maxId + 1;
  }

  updateHero(updatedHero: Hero): void {
    const existingHero = this.heroes().find((hero) => hero.id === updatedHero.id);

    if (!existingHero) throw new Error('No se encontró el Héroe');

    const isDuplicated = this.heroes().some(
      (currentHero) =>
        this.isSameHeroName(currentHero, updatedHero) && currentHero.id !== updatedHero.id,
    );
    if (isDuplicated) throw new Error('Ya existe un héroe con ese nombre y nombre real');

    this.heroes.update((heroes) =>
      heroes.map((hero) => (hero.id === updatedHero.id ? updatedHero : hero)),
    );
  }

  deleteHero(heroId: number): void {
    const heroExists = this.heroes().some((hero) => hero.id === heroId);
    if (!heroExists) {
      throw new Error('No se encontró el Héroe');
    }
    this.heroes.update((heroes) => heroes.filter((hero) => hero.id !== heroId));
  }

  private isSameHeroName(hero1: Hero, hero2: Hero): boolean {
    return (
      normalizeText(hero1.name) === normalizeText(hero2.name) &&
      normalizeText(hero1.realName) === normalizeText(hero2.realName)
    );
  }
}
