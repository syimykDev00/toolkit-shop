import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import {fetchProductsApi} from './shopApi';

const initialState = {
  product: [],
  favorite: [],
  basket: [],
  status: 'idle', // idle | loading | success | error
  error: null
}

export const fetchProducts = createAsyncThunk(
    'shop/fetchProducts',
    async(_, thunkAPI) => {
        try {
            const data = await fetchProductsApi()
            return data
        } catch (error) {
            return thunkAPI.rejectWithValue('Ошибка загрузки товаров')
        }
    }
)

const shopSlice = createSlice({
    name: 'shop',
    initialState,
    reducers: {
        addToBasket(state,action) {
            const found = state.basket.find(el => el.id === action.payload.id)
            if(found) {
                found.quantity += 1
            } else {
                state.basket.push({...action.payload, quantity: 1})
            }
        },
        decreaseToBasket(state, action) {
            const found = state.basket.find(el => el.id === action.payload)
            if (found && found.quantity > 1) {
                found.quantity -= 1
            }
        },
        deleteFromBasket(state,action) {
            state.basket = state.basket.filter(el => el.id !== action.payload)
        },
        addToFavorite(state,action) {
            const found = state.favorite.find(el => el.id === action.payload.id)
            if(found) {
                state.favorite = state.favorite.filter(el => el.id !== action.payload.id)
            } else {
                state.favorite.push({...action.payload, isLiked: true})
            }
        },
    },
    extraReducers: (builder) => {
        builder
        .addCase(fetchProducts.pending, (state) => {
            state.status = 'loading'
        })
        .addCase(fetchProducts.fulfilled, (state, action) => {
            state.status = 'success'
            state.product = action.payload
         })
        .addCase(fetchProducts.rejected, (state,action) => {
            state.status = 'error'
            state.error = action.payload
          })
    }
})

export const {
    addToBasket,
    decreaseToBasket,
    deleteFromBasket,
    addToFavorite
} = shopSlice.actions;

export default shopSlice.reducer;