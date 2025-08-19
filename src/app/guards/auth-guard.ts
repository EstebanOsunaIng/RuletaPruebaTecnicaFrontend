import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { catchError, map, of, tap } from 'rxjs';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject( AuthService)
  const router = inject( Router)

  return authService.verifyUser().pipe(
    map(isAuthenticated => {
      console.log('User88888888:', isAuthenticated);
      if ( !isAuthenticated ) {
        router.navigateByUrl( 'login' )
        return false;
      }

      return true;
    }),
    catchError( ( error ) => {
      console.error( error );
      router.navigateByUrl( 'home' );
      return of( false );
    })
  )
};

