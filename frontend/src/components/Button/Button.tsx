import React from "react"
import styled from "styled-components"

const ButtonWithStyle = styled.button`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 5px;
  border-radius: 50px;
  border: none;
`

const Button = (props) => {
  return <ButtonWithStyle {...props}>
    { props.children }
  </ButtonWithStyle>
}

export default Button