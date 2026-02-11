import styled from "styled-components";

const Container = styled.div`
  height: 25px;
  background-color: #6fc5bf;
  color: #fcfcfc;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 500;
  font-family: "Encode sans expanded", sans-serif;
`;

const Announcement = () => {
  return <Container>Free standard delivery for orders over $30</Container>;
};

export default Announcement;
