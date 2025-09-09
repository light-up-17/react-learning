function Welcome(props) {
  return <h2>Hello, {props.name}</h2>;
}

export default function PropsDemo() {
  return (
    <div>
      <Welcome name="Alice" />
      <Welcome name="Bob" />
    </div>
  );
}
