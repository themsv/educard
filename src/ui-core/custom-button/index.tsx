import { Button, ButtonProps } from "@mantine/core";

interface CustomButtonProps extends ButtonProps {
  onClick: () => void;
  label: string;
}

function CustomButton(props: CustomButtonProps) {
  const { label, loading, onClick, disabled = false } = props;
  return (
    <Button
      onClick={onClick}
      disabled={disabled}
      loading={loading}
      loaderProps={{ type: "dots" }}
    >
      {label}
    </Button>
  );
}

export default CustomButton;
