import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Container,
  Typography,
  Button,
  CardMedia,
} from "@mui/material";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((res) => setProduct(res.data));
  }, [id]);

  if (!product) return <div>Loading...</div>;

  return (
    <Container sx={{ mt: 4 }}>
      <CardMedia
        component="img"
        height="300"
        image={product.image}
        sx={{ objectFit: "contain" }}
      />

      <Typography variant="h4" gutterBottom>
        {product.title}
      </Typography>

      <Typography variant="h6" color="error">
        ${product.price}
      </Typography>

      <Typography sx={{ mt: 2 }}>
        {product.description}
      </Typography>

      <Button variant="contained" sx={{ mt: 3 }}>
        Thêm vào giỏ hàng
      </Button>
    </Container>
  );
}

export default ProductDetail;
