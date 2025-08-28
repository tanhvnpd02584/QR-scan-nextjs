import Link from "next/link"
interface Product {
  id: string,
  name: string, 
  type: string, 
  description: string,
}

const data: Array<Product>  = [
  {
    id: 'abc123',
    name: 'abc',
    type: 'xyz',
    description: 'this is a book'
  },
  {
    id: 'abc123',
    name: 'abc',
    type: 'xyz',
    description: 'this is a book'
  }
];

export default function Products() {
  return <>
  <h1> Hello Worlds</h1>
      { data.length > 0 
      ? (
        data.map((product: Product) => {
          return (
            <h1 key={product.id}>
              <Link href={`products/${product.id}`}>{product.id}</Link>
              <span >{`${product.name}, ${product.type}`}</span>
            </h1>
            )
        })
      ) 
      : (
        <h1>There is no data</h1>
      )}
  </>
}