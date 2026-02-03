import { HttpInterceptorFn } from '@angular/common/http';

const API_BASE_URL = 'http://localhost:8080';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // Ajouter le préfixe API si l'URL est relative
  let apiReq = req;
  if (!req.url.startsWith('http')) {
    apiReq = req.clone({
      url: `${API_BASE_URL}${req.url}`
    });
  }

  // Récupérer le token depuis sessionStorage
  const token = sessionStorage.getItem('auth_token');

  // Si token présent, ajouter l'en-tête Authorization
  if (token) {
    apiReq = apiReq.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return next(apiReq);
};
