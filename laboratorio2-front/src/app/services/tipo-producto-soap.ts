import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, tap } from 'rxjs/operators';
import { throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TipoProductoSoapService {

  private url = 'http://localhost:5085/TipoProductoService.svc';

  constructor(private http: HttpClient) {}

  listar() {
    const soapBody = `
    <soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                      xmlns:tem="http://tempuri.org/">
      <soapenv:Body>
        <tem:Listar/>
      </soapenv:Body>
    </soapenv:Envelope>`;

    const headers = new HttpHeaders({
      'Content-Type': 'text/xml; charset=utf-8',
      'SOAPAction': 'http://tempuri.org/ITipoProductoService/Listar'
    });

    return this.http.post(this.url, soapBody, {
      headers,
      responseType: 'text'
    }).pipe(
      tap(resp => console.log('Respuesta SOAP recibida:', resp)),
      catchError(error => {
        console.error('Error en SOAP:', error);
        return throwError(() => error);
      })
    );
  }

  insertar(id: number, tipo: string) {
    const soapBody = `
    <soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                      xmlns:tem="http://tempuri.org/"
                      xmlns:lab="http://schemas.datacontract.org/2004/07/Laboratorio2.Models">
      <soapenv:Body>
        <tem:Insertar>
          <tem:tipo>
            <lab:Id>${id}</lab:Id>
            <lab:Tipo>${tipo}</lab:Tipo>
          </tem:tipo>
        </tem:Insertar>
      </soapenv:Body>
    </soapenv:Envelope>`;

    const headers = new HttpHeaders({
      'Content-Type': 'text/xml; charset=utf-8',
      'SOAPAction': 'http://tempuri.org/ITipoProductoService/Insertar'
    });

    return this.http.post(this.url, soapBody, {
      headers,
      responseType: 'text'
    }).pipe(
      tap(() => console.log('Tipo insertado exitosamente')),
      catchError(error => {
        console.error('Error al insertar:', error);
        return throwError(() => error);
      })
    );
  }

  actualizar(id: number, tipo: string) {
    const soapBody = `
    <soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                      xmlns:tem="http://tempuri.org/"
                      xmlns:lab="http://schemas.datacontract.org/2004/07/Laboratorio2.Models">
      <soapenv:Body>
        <tem:Actualizar>
          <tem:tipo>
            <lab:Id>${id}</lab:Id>
            <lab:Tipo>${tipo}</lab:Tipo>
          </tem:tipo>
        </tem:Actualizar>
      </soapenv:Body>
    </soapenv:Envelope>`;

    const headers = new HttpHeaders({
      'Content-Type': 'text/xml; charset=utf-8',
      'SOAPAction': 'http://tempuri.org/ITipoProductoService/Actualizar'
    });

    return this.http.post(this.url, soapBody, {
      headers,
      responseType: 'text'
    }).pipe(
      tap(() => console.log('Tipo actualizado exitosamente')),
      catchError(error => {
        console.error('Error al actualizar:', error);
        return throwError(() => error);
      })
    );
  }

  eliminar(id: number) {
    const soapBody = `
    <soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                      xmlns:tem="http://tempuri.org/">
      <soapenv:Body>
        <tem:Eliminar>
          <tem:id>${id}</tem:id>
        </tem:Eliminar>
      </soapenv:Body>
    </soapenv:Envelope>`;

    const headers = new HttpHeaders({
      'Content-Type': 'text/xml; charset=utf-8',
      'SOAPAction': 'http://tempuri.org/ITipoProductoService/Eliminar'
    });

    return this.http.post(this.url, soapBody, {
      headers,
      responseType: 'text'
    }).pipe(
      tap(() => console.log('Tipo eliminado exitosamente')),
      catchError(error => {
        console.error('Error al eliminar:', error);
        return throwError(() => error);
      })
    );
  }
}
