import styles from "./notfound.module.css";
import img from "../../assets/image.jpg";

export const NotFound = () => {
  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Ops, parece que você se perdeu!</h1>
      <figure>
        <img src={img} alt="" />
      </figure>
    </main>
  );
};
