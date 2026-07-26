import { 
  collection, 
  getDocs, 
  query, 
  where,
  doc,
  getDoc
} from "firebase/firestore"
import { db } from "../firebase/db"


export const getFeaturedProducts = async () => {

  const productsCollection = collection(db, "products")

  const productsQuery = query(
    productsCollection,
    where("featured", "==", true)
  )

  const snapshot = await getDocs(productsQuery)

  const products = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data()
  }))

  return products
}

export const getProductById = async (id) => {

  const productRef = doc(db, "products", id)

  const snapshot = await getDoc(productRef)


  if (snapshot.exists()) {

    return {
      id: snapshot.id,
      ...snapshot.data()
    }

  }

  return null
}