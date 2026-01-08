import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductoSoap } from '../../services/producto-soap';
import { TipoProductoSoapService } from '../../services/tipo-producto-soap';

@Component({
  selector: 'app-producto',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './producto.html',
  styleUrl: './producto.scss'
})
export class Producto implements OnInit {
  lista: any[] = [];
  tipos: any[] = [];
  nuevoProducto = { id: 0, idTipo: 0, descripcion: '', valor: 0, costo: 0 };
  editandoId: number | null = null;
  mensajeExito = '';

  constructor(
    private soapProducto: ProductoSoap,
    private soapTipo: TipoProductoSoapService
  ) {}

  ngOnInit(): void {
    this.cargarTipos();
    this.cargarLista();
  }

  cargarTipos(): void {
    this.soapTipo.listar().subscribe(resp => {
      console.log('Respuesta SOAP Tipos:', resp);
      this.tipos = this.parsearTipos(resp);
      console.log('Tipos cargados:', this.tipos);
    }, error => {
      console.error('Error al cargar tipos:', error);
    });
  }

  parsearTipos(xml: string) {
    console.log('Parsando tipos...');
    let lista: any[] = [];
    
    const cleanXml = xml.replace(/></g, '><');
    const tipoRegex = /<a:TipoProducto>([\s\S]*?)<\/a:TipoProducto>/gi;
    let match;
    
    while ((match = tipoRegex.exec(cleanXml)) !== null) {
      const block = match[1];
      const idMatch = block.match(/<a:Id>(\d+)<\/a:Id>/i);
      const tipoMatch = block.match(/<a:Tipo>([^<]*)<\/a:Tipo>/i);
      
      if (idMatch && tipoMatch) {
        const id = parseInt(idMatch[1]);
        const tipo = tipoMatch[1];
        
        if (!lista.find(t => t.id === id)) {
          lista.push({ id, tipo });
        }
      }
    }
    
    console.log('Tipos parseados:', lista);
    return lista;
  }

  cargarLista(): void {
    this.soapProducto.listar().subscribe(resp => {
      console.log('Respuesta SOAP Productos:', resp);
      this.lista = this.parsear(resp);
      console.log('Productos cargados:', this.lista);
    }, error => {
      console.error('Error al listar productos:', error);
      this.mensajeExito = 'Error al cargar datos: ' + (error.error?.message || error.message || 'desconocido');
    });
  }

  parsear(xml: string) {
    console.log('Parsando productos...');
    let lista: any[] = [];
    
    const cleanXml = xml.replace(/></g, '><');
    const productoRegex = /<a:Producto>([\s\S]*?)<\/a:Producto>/gi;
    let match;
    
    while ((match = productoRegex.exec(cleanXml)) !== null) {
      const block = match[1];
      
      const idMatch = block.match(/<a:Id>(\d+)<\/a:Id>/i);
      const idTipoMatch = block.match(/<a:IdTipo>(\d+)<\/a:IdTipo>/i);
      const descripcionMatch = block.match(/<a:Descripcion>([^<]*)<\/a:Descripcion>/i);
      const valorMatch = block.match(/<a:Valor>([\d.]+)<\/a:Valor>/i);
      const costoMatch = block.match(/<a:Costo>([\d.]+)<\/a:Costo>/i);
      
      if (idMatch && idTipoMatch && descripcionMatch && valorMatch && costoMatch) {
        const id = parseInt(idMatch[1]);
        
        if (!lista.find(p => p.id === id)) {
          lista.push({
            id,
            idTipo: parseInt(idTipoMatch[1]),
            descripcion: descripcionMatch[1],
            valor: parseFloat(valorMatch[1]),
            costo: parseFloat(costoMatch[1])
          });
        }
      }
    }
    
    console.log('Productos parseados:', lista);
    return lista;
  }

  guardarProducto(): void {
    if (!this.nuevoProducto.descripcion.trim()) {
      this.mensajeExito = 'Por favor, ingrese la descripción';
      return;
    }

    if (this.nuevoProducto.idTipo === 0) {
      this.mensajeExito = 'Por favor, seleccione un tipo';
      return;
    }

    if (this.editandoId !== null) {
      this.soapProducto.actualizar(
        this.editandoId,
        this.nuevoProducto.idTipo,
        this.nuevoProducto.descripcion,
        this.nuevoProducto.valor,
        this.nuevoProducto.costo
      ).subscribe(() => {
        this.mensajeExito = 'Producto actualizado exitosamente';
        this.limpiarFormulario();
        this.cargarLista();
      }, error => {
        console.error('Error:', error);
        this.mensajeExito = 'Error al actualizar: ' + (error.error?.message || error.message || 'desconocido');
      });
    } else {
      const newId = this.lista.length > 0 ? Math.max(...this.lista.map(p => p.id)) + 1 : 1;
      this.soapProducto.insertar(
        newId,
        this.nuevoProducto.idTipo,
        this.nuevoProducto.descripcion,
        this.nuevoProducto.valor,
        this.nuevoProducto.costo
      ).subscribe(() => {
        this.mensajeExito = 'Producto agregado exitosamente';
        this.limpiarFormulario();
        this.cargarLista();
      }, error => {
        console.error('Error:', error);
        this.mensajeExito = 'Error al agregar: ' + (error.error?.message || error.message || 'desconocido');
      });
    }
  }

  editar(producto: any): void {
    this.editandoId = producto.id;
    this.nuevoProducto = { ...producto };
  }

  eliminar(id: number): void {
    if (confirm('¿Está seguro de que desea eliminar este producto?')) {
      this.soapProducto.eliminar(id).subscribe(() => {
        this.mensajeExito = 'Producto eliminado exitosamente';
        this.cargarLista();
      }, error => {
        console.error('Error:', error);
        this.mensajeExito = 'Error al eliminar: ' + (error.error?.message || error.message || 'desconocido');
      });
    }
  }

  limpiarFormulario(): void {
    this.nuevoProducto = { id: 0, idTipo: 0, descripcion: '', valor: 0, costo: 0 };
    this.editandoId = null;
  }

  obtenerNombreTipo(idTipo: number): string {
    const tipo = this.tipos.find(t => t.id === idTipo);
    return tipo ? tipo.tipo : 'Desconocido';
  }
}
