
import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpEvent, HttpResponse, HttpRequest, HttpHandler } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

    intercept(req: HttpRequest<any>,
              next: HttpHandler): Observable<HttpEvent<any>> {
        const apiHost = 'http://s3auto-env.eba-dqkeutck.us-east-2.elasticbeanstalk.com';
        let request = req;
        if (!environment.production && req.url.startsWith(apiHost)) {
            request = req.clone({ url: req.url.replace(apiHost, environment.apiUrl) });
        }

        const idToken = sessionStorage.getItem("TOKEN");
        if (idToken) {
            const cloned = request.clone({
                headers: req.headers.set("Authorization",
                    "Bearer " + idToken)
            });

            return next.handle(cloned);
        }
        else {
            return next.handle(request);
        }
    }
}
