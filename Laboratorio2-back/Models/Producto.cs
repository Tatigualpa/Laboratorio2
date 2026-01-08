using System.Runtime.Serialization;

namespace Laboratorio2.Models
{
    [DataContract]
    public class Producto
    {
        [DataMember]
        public int Id { get; set; }

        [DataMember]
        public int IdTipo { get; set; }

        [DataMember]
        public string? Descripcion { get; set; }

        [DataMember]
        public double Valor { get; set; }

        [DataMember]
        public double Costo { get; set; }
    }
}
