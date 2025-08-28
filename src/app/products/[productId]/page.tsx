import { Metadata } from "next";

interface Props {
  params: {
    productId: string;
  }
}

export const generateMetadata = ({ params }: Props): Metadata => {
  return {
    title: `Product ${params.productId}`,
    
  }
}

export default function ProductDetail({ params }: { params: {
  productId: string;
}}) {
  return <h1>This is Product detail {params.productId}</h1>
}