using CoreWCF;
using System.Collections.Generic;
using Laboratorio2.Models;

namespace Laboratorio2.Services
{
    [ServiceContract]
    public interface ITipoProductoService
    {
        [OperationContract]
        List<TipoProducto> Listar();

        [OperationContract]
        void Insertar(TipoProducto tipo);

        [OperationContract]
        void Actualizar(TipoProducto tipo);

        [OperationContract]
        void Eliminar(int id);
    }
}
