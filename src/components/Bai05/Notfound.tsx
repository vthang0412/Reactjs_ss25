import { Link } from 'react-router-dom';

export default function Notfound() {
  return (
     <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1 style={{ fontSize: "80px", marginBottom: "10px" }}>404</h1>
      <p style={{ fontSize: "20px" }}>Not Found</p>
      <Link to="/" style={{ color: "blue", textDecoration: "underline" }}>
        Quay về trang chủ
      </Link>
    </div>
  );
}
