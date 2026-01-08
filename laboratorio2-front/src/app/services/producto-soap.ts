import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, tap } from 'rxjs/operators';
import { throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductoSoap {
  
  private url = 'http://localhost:5085/ProductoService.svc';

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
      'SOAPAction': 'http://tempuri.org/IProductoService/Listar'
    });

    return this.http.post(this.url, soapBody, {
      headers,
      responseType: 'text'
    }).pipe(
      tap(resp => console.log('Respuesta SOAP Productos recibida:', resp)),
      catchError(error => {
        console.error('Error en SOAP Productos:', error);
        return throwError(() => error);
      })
    );
  }

  insertar(id: number, idTipo: number, descripcion: string, valor: number, costo: number) {
    const soapBody = `
    <soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                      xmlns:tem="http://tempuri.org/"
                      xmlns:lab="http://schemas.datacontract.org/2004/07/Laboratorio2.Models">
      <soapenv:Body>
        <tem:Insertar>
          <tem:producto>
            <lab:Costo>${costo}</lab:Costo>
            <lab:Descripcion>${descripcion}</lab:Descripcion>
            <lab:Id>${id}</lab:Id>
            <lab:IdTipo>${idTipo}</lab:IdTipo>
            <lab:Valor>${valor}</lab:Valor>
          </tem:producto>
        </tem:Insertar>
      </soapenv:Body>
    </soapenv:Envelope>`;

    const headers = new HttpHeaders({
      'Content-Type': 'text/xml; charset=utf-8',
      'SOAPAction': 'http://tempuri.org/IProductoService/Insertar'
    });

    return this.http.post(this.url, soapBody, {
      headers,
      responseType: 'text'
    }).pipe(
      tap(() => console.log('Producto insertado exitosamente')),
      catchError(error => {
        console.error('Error al insertar producto:', error);
        return throwError(() => error);
      })
    );
  }

  actualizar(id: number, idTipo: number, descripcion: string, valor: number, costo: number) {
    const soapBody = `
    <soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                      xmlns:tem="http://tempuri.org/"
                      xmlns:lab="http://schemas.datacontract.org/2004/07/Laboratorio2.Models">
      <soapenv:Body>
        <tem:Actualizar>
          <tem:producto>
            <lab:Costo>${costo}</lab:Costo>
            <lab:Descripcion>${descripcion}</lab:Descripcion>
            <lab:Id>${id}</lab:Id>
            <lab:IdTipo>${idTipo}</lab:IdTipo>
            <lab:Valor>${valor}</lab:Valor>
          </tem:producto>
        </tem:Actualizar>
      </soapenv:Body>
    </soapenv:Envelope>`;

    const headers = new HttpHeaders({
      'Content-Type': 'text/xml; charset=utf-8',
      'SOAPAction': 'http://tempuri.org/IProductoService/Actualizar'
    });

    return this.http.post(this.url, soapBody, {
      headers,
      responseType: 'text'
    }).pipe(
      tap(() => console.log('Producto actualizado exitosamente')),
      catchError(error => {
        console.error('Error al actualizar producto:', error);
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
      'SOAPAction': 'http://tempuri.org/IProductoService/Eliminar'
    });

    return this.http.post(this.url, soapBody, {
      headers,
      responseType: 'text'
    }).pipe(
      tap(() => console.log('Producto eliminado exitosamente')),
      catchError(error => {
        console.error('Error al eliminar producto:', error);
        return throwError(() => error);
      })
    );
  }
}
