import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { getFeaturedProducts } from "../services/products"
import ItemList from "../components/products/ItemList"

const CategoryProductsContainer = () => {

    const { categoryName } = useParams()

    const [products, setProducts] = useState([])

    useEffect(() => {

        getFeaturedProducts()
            .then((data) => {

                const filteredProducts = data.filter((prod) => {
                    return prod.category === categoryName
                })

                setProducts(filteredProducts)

            })

    }, [categoryName])

    return (

        <ItemList products={products} />

    )

}

export default CategoryProductsContainer