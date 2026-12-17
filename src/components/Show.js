import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { collection, getDocs, doc, deleteDoc } from 'firebase/firestore';
import { db } from '../firebaseConfig/firebase';

import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
const MySwal = withReactContent(Swal);

const Show = () => {
  // 1. Hook con un arreglo vacío
  const [products, setProducts] = useState([]);

  // 2. Referencia a la colección "productos"
  const productsCollection = collection(db, 'productos');

  // 3. Función para traer todos los documentos
  const getProducts = async () => {
    const data = await getDocs(productsCollection);
    setProducts(
      data.docs.map((d) => ({ ...d.data(), id: d.id }))
    );
  };

  // 4. Función para eliminar un documento
  const deleteProduct = async (id) => {
    const productDoc = doc(db, 'productos', id);
    await deleteDoc(productDoc);
    getProducts(); // Recarga la tabla después de eliminar
  };

  // 5. Confirmación con SweetAlert antes de eliminar
  const confirmDelete = (id) => {
    MySwal.fire({
      title: '¿Eliminar el producto?',
      text: 'Esta acción no se puede deshacer',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
    }).then((result) => {
      if (result.isConfirmed) {
        deleteProduct(id);
        MySwal.fire('Eliminado', 'El producto fue eliminado', 'success');
      }
    });
  };

  // 6. useEffect: carga los datos cuando el componente aparece
  useEffect(() => {
    getProducts();
    // eslint-disable-next-line
  }, []);

  // 7. Vista del componente
  return (
    <div className="container">
      <div className="row">
        <div className="col">
          <div className="d-grid gap-2">
            <Link to="/create" className="btn btn-secondary mt-2 mb-2">
              Create
            </Link>
          </div>

          <table className="table table-dark table-hover">
            <thead>
              <tr>
                <th>Descripcion</th>
                <th>Cantidad</th>
                <th>Accion</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>{product.fld_descripcion}</td>
                  <td>{product.fld_cantidad}</td>
                  <td>
                    <Link
                      to={`/edit/${product.id}`}
                      className="btn btn-light m-2"
                    >
                      <i className="fa-solid fa-pencil"></i>
                    </Link>
                    <button
                      onClick={() => confirmDelete(product.id)}
                      className="btn btn-danger m-2"
                    >
                      <i className="fa-solid fa-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Show;