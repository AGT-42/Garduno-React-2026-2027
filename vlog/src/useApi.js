import { useCallback, useEffect, useState } from "react";
import { api } from "./api";

export default function useApi(path) {
  const [state, setState] = useState({});

  const reload = useCallback(
    () =>
      api(path).then(
        (data) => setState({ path, data }),
        (error) => setState({ path, error }),
      ),
    [path],
  );

  useEffect(() => {
    reload();
  }, [reload]);

  // Ignore results that belong to a previous path
  return { ...(state.path === path && state), reload };
}
