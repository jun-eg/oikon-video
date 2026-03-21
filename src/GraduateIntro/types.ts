export type Graduate = {
  id: string;
  name: string;
  photos: [
    string | null, // 1.jpg: 幼少期①
    string | null, // 2.jpg: 幼少期②
    string | null, // 3.jpg: 幼少期③
    string | null, // 4.jpg: 幼少期④
    string | null, // 5.jpg: 現在の写真
  ];
};
