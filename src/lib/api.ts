export async function apiFetch(
  url: string,
  options: RequestInit = {}
) {

  const token =
    typeof window !== "undefined"
      ? localStorage.getItem("token")
      : null;


  const response = await fetch(
    url,
    {
      ...options,

      cache: "no-store",

      headers: {

        "Content-Type": "application/json",

        ...(token && {
          Authorization: `Bearer ${token}`,
        }),

        ...options.headers,

      },

    }
  );


  if (!response.ok) {

    const error =
      await response.json();

    throw new Error(
      error.message || "API request failed"
    );

  }


  return response.json();

}