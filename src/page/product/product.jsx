import React, {useEffect} from 'react';
import {useSelector, useDispatch} from 'react-redux';
import {fetchProducts} from '../../features/shop/shopSlice';
import ProductCard from './productCard';

const Product = () => {
    const {product, status, error} = useSelector(state => state.shop)
    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(fetchProducts())
    }, [dispatch])

    if(status === 'lodaing') return <h2>Загрузка...</h2>
    if(status === 'error') return <h2>{error}</h2>

    return (
        <div className='container'>
            <div className='d-flex flex-wrap justify-content-between'>
                {product.map(el => (
                    <ProductCard key={el.id} product={el}/>
                ))}
            </div>
        </div>
    )
}

export default Product;