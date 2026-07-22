interface TransformValueParams {
  value: unknown;
}

export function trimString({ value }: TransformValueParams): unknown {
  return typeof value === 'string' ? value.trim() : value;
}

export function trimOptionalString({ value }: TransformValueParams): unknown {
  const transformedValue = typeof value === 'string' ? value.trim() : value;

  return transformedValue === '' ? undefined : transformedValue;
}

export function trimStringArray({ value }: TransformValueParams): unknown {
  if (!Array.isArray(value)) {
    return value;
  }

  return value.map((item: unknown) =>
    typeof item === 'string' ? item.trim() : item,
  );
}
