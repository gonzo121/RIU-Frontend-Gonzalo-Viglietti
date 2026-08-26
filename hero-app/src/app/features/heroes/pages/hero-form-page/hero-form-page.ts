import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { HeroService } from '../../services/hero';
import { ActivatedRoute, Router } from '@angular/router';
import { CreateHero, Hero } from '../../models/hero.model';
import { HeroForm } from '../../components/hero-form/hero-form';
import { LoadingService } from '../../../../core/services/loading.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-hero-form-page',
  imports: [HeroForm],
  templateUrl: './hero-form-page.html',
  styleUrl: './hero-form-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroFormPage implements OnInit {
  private readonly heroService = inject(HeroService);
  private readonly loadingService = inject(LoadingService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly snackBar = inject(MatSnackBar);

  protected hero: Hero | undefined;

  protected heroId: number | null = null;
  protected isViewMode = signal(false);
  protected isEditMode = signal(false);

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      return;
    }

    this.isEditMode.set(this.router.url.endsWith('/edit'));

    if (!this.isEditMode()) this.isViewMode.set(true);

    this.heroId = Number(id);

    this.hero = this.heroService.getHeroById(this.heroId);
  }

  protected async createHero(hero: CreateHero): Promise<void> {
    try{
      await this.loadingService.run(async () => {
        this.heroService.createHero(hero);

        this.showSuccessOperation('Héroe creado correctamente');

        this.router.navigate(['/heroes']);
      });

    } catch(error) {
      this.showError(error)
    }
  }

  protected async updateHero(hero: CreateHero): Promise<void> {
    if (this.heroId === null) return;

    const updateHero: Hero = {
      id: this.heroId,
      ...hero,
    };

    try{
      await this.loadingService.run(async () => {
          this.heroService.updateHero(updateHero);
          
          this.showSuccessOperation('Héroe modificado correctamente');

          await this.router.navigate(['/heroes']);
        }
      );


    } catch(error) {
      this.showError(error);
    }

  }

  protected cancel(): void {
    this.router.navigate(['/heroes']);
  }

  protected async redirectToEdit(heroId: number): Promise<void> {
    await this.loadingService.run(() => this.isViewMode.set(false), 400);
    this.router.navigate(['/heroes', heroId, 'edit']);
  }

  private showError(error: unknown): void {
    const message = 
      error instanceof Error
      ? error.message
      : 'Ocurrió un error inesperado';

    this.snackBar.open(message, 'Cerrar', {
      duration: 4000,
    });
  }

    private showSuccessOperation(message: string): void {
      this.snackBar.open(message, 'Cerrar', {
        duration: 4000,
      });
    }

}
