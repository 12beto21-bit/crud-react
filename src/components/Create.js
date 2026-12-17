import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebaseConfig/firebase';
import Swal from 'sweetalert2';

const Create = () => {

    const [descripcion, setDescripcion] = useState('');
    const [cantidad, setCantidad] = useState(0);


    const navigate = useNavigate();


    const productsCollection = collection(db, 'productos');


    const store = async (e) => {
        e.preventDefault();
        await addDoc(productsCollection, {
            fld_descripcion: descripcion,
            fld_cantidad: Number(cantidad),
        });
        await Swal.fire('Guardado', 'El producto fue creado', 'success');
        navigate('/');
    };

    return (
        <div className="container">
            <div className="row">
                <div className="col">
                    <h1>Create Product</h1>
                    <form onSubmit={store}>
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
                            Guardar
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Create;