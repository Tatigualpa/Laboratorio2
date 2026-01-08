import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipoProductoSoapService } from '../../services/tipo-producto-soap';

@Component({
  selector: 'app-tipo-producto',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tipo-producto.html',
  styleUrl: './tipo-producto.scss'
})
export class TipoProductoComponent implements OnInit {

  lista: any[] = [];
  nuevoTipo = { id: 0, tipo: '' };
  editandoId: number | null = null;
  mensajeExito = '';

  constructor(private soap: TipoProductoSoapService) {}

  ngOnInit(): void {
    this.cargarLista();
  }

  cargarLista(): void {
    this.soap.listar().subscribe(resp => {
      console.log('Respuesta SOAP:', resp);
      this.lista = this.parsear(resp);
      console.log('Lista parseada:', this.lista);
    }, error => {
      console.error('Error al listar:', error);
      this.mensajeExito = 'Error al cargar datos: ' + (error.error?.message || error.message || 'desconocido');
    });
  }

  parsear(xml: string) {
    console.log('XML recibido:', xml.substring(0, 300));
    let lista: any[] = [];
    
    const cleanXml = xml.replace(/></g, '><');
    const tipoRegex = /<a:TipoProducto>([\s\S]*?)<\/a:TipoProducto>/gi;
    let match;
    
    while ((match = tipoRegex.exec(cleanXml)) !== null) {
      const block = match[1];
      console.log('Bloque encontrado:', block);
      
      const idMatch = block.match(/<a:Id>(\d+)<\/a:Id>/i);
      const tipoMatch = block.match(/<a:Tipo>([^<]*)<\/a:Tipo>/i);
      
      console.log('Matches:', { idMatch, tipoMatch });
      
      if (idMatch && tipoMatch) {
        const id = parseInt(idMatch[1]);
        const tipo = tipoMatch[1];
        
        console.log('Valor parseado:', { id, tipo });
        
        if (!lista.find(t => t.id === id)) {
          lista.push({ id, tipo });
        }
      }
    }
    
    console.log('Total parseados:', lista.length, lista);
    return lista;
  }

  guardarTipo(): void {
    if (!this.nuevoTipo.tipo.trim()) {
      this.mensajeExito = 'Por favor, ingrese el nombre del tipo';
      return;
    }

    if (this.editandoId !== null) {
      this.soap.actualizar(this.editandoId, this.nuevoTipo.tipo).subscribe(() => {
        this.mensajeExito = 'Tipo actualizado exitosamente';
        this.limpiarFormulario();
        this.cargarLista();
      }, error => {
        console.error('Error:', error);
        this.mensajeExito = 'Error al actualizar: ' + (error.error?.message || error.message || 'desconocido');
      });
    } else {
      const newId = this.lista.length > 0 ? Math.max(...this.lista.map(t => t.id)) + 1 : 1;
      this.soap.insertar(newId, this.nuevoTipo.tipo).subscribe(() => {
        this.mensajeExito = 'Tipo agregado exitosamente';
        this.limpiarFormulario();
        this.cargarLista();
      }, error => {
        console.error('Error:', error);
        this.mensajeExito = 'Error al agregar: ' + (error.error?.message || error.message || 'desconocido');
      });
    }
  }

  editar(tipo: any): void {
    this.editandoId = tipo.id;
    this.nuevoTipo = { ...tipo };
  }

  eliminar(id: number): void {
    if (confirm('¿Está seguro de que desea eliminar este tipo?')) {
      this.soap.eliminar(id).subscribe(() => {
        this.mensajeExito = 'Tipo eliminado exitosamente';
        this.cargarLista();
      }, error => {
        console.error('Error:', error);
        this.mensajeExito = 'Error al eliminar: ' + (error.error?.message || error.message || 'desconocido');
      });
    }
  }

  limpiarFormulario(): void {
    this.nuevoTipo = { id: 0, tipo: '' };
    this.editandoId = null;
  }
}
