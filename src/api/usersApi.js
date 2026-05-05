import axios from "axios";

export const fetchUsers = async ({ queryKey }) => {
  const [_key, params] = queryKey;
  const { search, page } = params;

  const limit = 10;
  const skip = (page - 1) * limit;

  let url = "";

  if (search && search.trim() !== "") {
    url = `https://dummyjson.com/users/search?q=${search}&limit=${limit}&skip=${skip}`;
  } else {
    url = `https://dummyjson.com/users?limit=${limit}&skip=${skip}`;
  }

  const res = await axios.get(url);

  return {
    users: res.data.users,
    total: res.data.total || 0,
  };
};