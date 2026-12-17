import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '../firebaseConfig/firebase';

const Edit = () => {
 
  const [descripcion, setDescripcion] = useState('');
  const [cantidad, setCantidad] = useState(0);

  
  const navigate = useNavigate();
  const { id } = useParams();

  
  const update = async (e) => {
    e.preventDefault();
    const productDoc = doc(db, 'productos', id);
    await updateDoc(productDoc, {
      fld_descripcion: descripcion,
      fld_cantidad: Number(cantidad),
    });
    navigate('/');
  };

  
  const getProductById = async (id) => {
    const productDoc = await getDoc(doc(db, 'productos', id));
    if (productDoc.exists()) {
      setDescripcion(productDoc.data().fld_descripcion);
      setCantidad(productDoc.data().fld_cantidad);
    } else {
      console.log('El producto no existe');
    }
  };

  useEffect(() => {
    getProductById(id);
    
  }, []);

  
  return (
    <div className="container">
      <div className="row">
        <div className="col">
          <h1>Edit Product</h1>
          <form onSubmit={update}>
            <div className="mb-3">
              <label className="form-label">Descripcion</label>
              <input
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
                type="text"
                className="form-control"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Cantidad</label>
              <input
                value={cantidad}
                onChange={(e) => setCantidad(e.target.value)}
                type="number"
                className="form-control"
                required
              />
            </div>

            <button type="submit" className="btn btn-primary">
              Actualizar
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Edit;