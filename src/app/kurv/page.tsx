"use client";

import { useRouter } from 'next/navigation';
import Navbar from "../../component/Navbar";
import { useCart } from '../../Context/CartContext';
import 'bulma/css/bulma.min.css';
import "@/app/globals.css";
import Image from "next/image";

export default function Kurv() {
    const { cartItems, removeFromCart, updateQuantity } = useCart();
    const router = useRouter();

    const totalPrice = cartItems.reduce((total, item) => total + ((item.price as number) * item.quantity), 0);

    return (
        <>
            <Navbar />
            <div className="section pt-5">
                {cartItems.length === 0 ? (
                    <div className='container is-flex is-flex-direction-column is-justify-content-center is-align-items-center'>
                        <div className='mt-5 ml-5 is-align-items-center'>
                            <p className="title mt-5" style={{ color: '#F0F0F0' }}>Din kurv er tom 🌺!</p>
                        </div>
                        <button
                            onClick={() => router.push('/produkter')}
                            className="button is-large is-primary my-6"
                            style={{ backgroundColor: '#F0F0F0', color: '#1E2B18' }}
                        >
                            Produkter
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="box">
                            <h2 className="title is-3">Din indkøbskurv</h2>
                            {cartItems.map((item) => (
                                <div className="media mb-4" key={item.idBlomst}>
                                    <div className="media-left">
                                        <figure className="image is-32x32">
                                            <Image src={item.image as string} alt={item.name as string}  width={32} height={32}/>
                                        </figure>
                                    </div>
                                    <div className="media-content">
                                        <p className="title is-5">{item.name as string}</p>
                                        <p className="subtitle is-6">Pris: {item.price as string} kr</p>
                                        <div className="buttons">
                                            <button
                                                className="button is-danger is-small"
                                                onClick={() => removeFromCart(item.idBlomst)}
                                            >
                                                Fjern
                                            </button>
                                            <div className="field has-addons">
                                                <p className="control">
                                                    <button
                                                        className="button is-small"
                                                        onClick={() => updateQuantity(item.idBlomst, item.quantity - 1)}
                                                        disabled={item.quantity <= 1}
                                                    >
                                                        -
                                                    </button>
                                                </p>
                                                <p className="control">
                                                    <input
                                                        className="input is-small"
                                                        type="text"
                                                        value={item.quantity}
                                                        style={{ width: '50px', textAlign: 'center' }}
                                                        readOnly
                                                    />
                                                </p>
                                                <p className="control">
                                                    <button
                                                        className="button is-small"
                                                        onClick={() => updateQuantity(item.idBlomst, item.quantity + 1)}
                                                    >
                                                        +
                                                    </button>
                                                </p>
                                            </div>
                                        </div>
                                        <p>Total: {((item.price as number) * item.quantity).toFixed(2)} kr</p>
                                    </div>
                                </div>
                            ))}
                            <div className="has-text-right">
                                <h3 className="title is-4">Samlet pris: {totalPrice.toFixed(2)} kr</h3>
                                <button
                                    className="button is-medium"
                                    onClick={() => router.push('/tjekud')}
                                    style={{ backgroundColor: '#1E2B18', color: '#F0F0F0' }}
                                >
                                    Gå til tjek ud
                                </button>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </>
    );
}