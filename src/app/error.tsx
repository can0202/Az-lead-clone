'use client';

const error = ({ error }: { error: Error }) => {
  return (
    <div>
      <h1>Something went wrong</h1>
    </div>
  );
};

export default error;
