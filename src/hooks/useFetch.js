// Importamos los hooks necesarios de React
import { useEffect, useState } from "react";

// Importamos el cliente Axios configurado
import api from "../api/client";

// Hook reutilizable para hacer peticiones GET
export default function useFetch(url) {

  // Estado para los datos
  const [data, setData] = useState(null);

  // Estado para carga
  const [loading, setLoading] = useState(true);

  // Estado para errores
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);

    api.get(url)
      .then(res => {
        setData(res.data);
        setError(null);
      })
      .catch(err => {
        setError("Error al cargar los datos");
      })
      .finally(() => {
        setLoading(false);
      });

  }, [url]);

  // Retornamos todo lo necesario
  return { data, loading, error };
}
