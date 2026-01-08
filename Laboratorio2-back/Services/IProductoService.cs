using CoreWCF;
using System.Collections.Generic;
using Laboratorio2.Models;

namespace Laboratorio2.Services
{
    [ServiceContract]
    public interface IProductoService
    {
        [OperationContract]
        List<Producto> Listar();

        [OperationContract]
        void Insertar(Producto producto);

        [OperationContract]
        void Actualizar(Producto producto);

        [OperationContract]
        void Eliminar(int id);
    }
}
