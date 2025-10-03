
import { Service_data } from "../utils/Service";
import Card from "react-bootstrap/Card";

const Service = () => {
  return (
    <div className="pt-5 pb-5 bg-light text-center">
      <h1 className="fw-bold display-5">Features That Keep You Hooked!</h1>
      <p className="fw-semibold mb-5">Meet, Chat, Share – Anytime, Anywhere!</p>

      <div className="d-flex flex-wrap justify-content-center gap-15">
        {Service_data.map((item, index) => {
          const { title, para } = item;
          return (
            <Card key={index} style={{ width: "25rem", height: "10rem" }} className="shadow-lg">
              <Card.Body className="bg-light rounded">
                <Card.Title className="fw-bold p-2">{title}</Card.Title>
                <Card.Text>{para}</Card.Text>
              </Card.Body>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default Service;
