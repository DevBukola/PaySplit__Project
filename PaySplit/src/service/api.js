import axios from "axios";

export default axios.create({
  baseURL: `https://paysplit-be-dev-14573850302.europe-west1.run.app/api/v1`,
});