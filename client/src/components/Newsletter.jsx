import { Send } from "@material-ui/icons";
import styled from "styled-components";
import newsletter from "./newsletter.jpg";
import { mobile } from "../responsive";

const Container = styled.div`
  height: 60vh;
  background-image: url(${newsletter});
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: left;
  justify-content: center;
  flex-direction: column;
  padding: 30px;
  margin-top: 40px;
`;
const Title = styled.h1`
  font-size: 70px;
  margin-bottom: 20px;
  color: #fcfcfc;
  font-family: "Outfit", sans-serif;
  margin-right: 400px;
  ${mobile({ fontSize: "40px" })}
`;

const Desc = styled.div`
  font-size: 24px;
  font-weight: 300;
  margin-bottom: 20px;
  color: #fcfcfc;
`;

const InputContainer = styled.div`
  width: 50%;
  height: 40px;
  background-color: #fcfcfc;
  display: flex;
  justify-content: space-between;
  border: 1px solid lightgray;
  ${mobile({ width: "80%" })}
`;

const Input = styled.input`
  border: none;
  flex: 8;
  padding-left: 20px;
`;

const Button = styled.button`
  flex: 1;
  border: none;
  background-color: #1d676c;
  color: #fcfcfc;
`;

const Newsletter = () => {
  return (
    <Container>
      <Title>SUBSCRIBE TO OUR NEWSLETTER</Title>
      <Desc>Get timely updates about our freshest sales.</Desc>
      <InputContainer>
        <Input placeholder="Type in your email" />
        <Button>
          <Send />
        </Button>
      </InputContainer>
    </Container>
  );
};

export default Newsletter;
