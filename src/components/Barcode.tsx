import { useEffect, useRef } from 'react';
import JsBarcode from 'jsbarcode';

interface BarcodeProps {
  value: string;
  width?: number;
  height?: number;
  fontSize?: number;
  format?: string;
  displayValue?: boolean;
}

export function Barcode({
  value,
  width = 2,
  height = 70,
  fontSize = 20,
  format = 'CODE128',
  displayValue = true,
}: BarcodeProps) {
  const ref = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (!ref.current || !value) return;
    try {
      JsBarcode(ref.current, value, {
        format,
        width,
        height,
        fontSize,
        displayValue,
        lineColor: '#000000',
      });
    } catch {
      /* invalid value */
    }
  }, [value, width, height, fontSize, format, displayValue]);

  if (!value) return null;
  return <svg ref={ref} />;
}
