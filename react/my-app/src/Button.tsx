interface MyComponentProps {
  btnText: string;
  btntype: "button" | "submit" | "reset";
}

function MyComponent({ btnText, btntype }: MyComponentProps) {
  return (
    <>
      <button type={btntype}>
        {btnText}
      </button>
    </>
  );
}

export default MyComponent;a