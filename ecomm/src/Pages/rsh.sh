#!/bin/bash

for i in "$@"
do
  mkdir -p $i

  cat <<EOF > $i/$i.jsx
import styles from "./$i.module.css";

function ${i^}() {
  return (
    <div className={styles.container}>
      ${i^} Component
    </div>
  );
}

export default ${i^};
EOF

  touch $i/$i.module.css

done
