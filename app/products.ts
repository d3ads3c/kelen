export type Product = {
  id: string;
  name: string;
  type: string;
  category: "Sun" | "Optical";
  image: string;
  images: string[];
  tone: string;
  description: string;
  details: string[];
};

const image = (filename: string) => `/img/products/transparent/${filename}.png`;

export const products: Product[] = [
  {
    id: "01985",
    name: "Sol 01",
    type: "Sculpted acetate",
    category: "Sun",
    image: image("24ECF7FE-3F3A-4E2C-862D-30E628792CD1"),
    images: [
      image("24ECF7FE-3F3A-4E2C-862D-30E628792CD1"),
      image("F629618D-A6BB-4216-B3FE-2ECC6529580D"),
    ],
    tone: "sand",
    description:
      "A confident silhouette with an easy feel. Sol 01 brings a little structure to every day, with considered proportions made to wear on repeat.",
    details: ["Sculpted acetate frame", "UV400 lenses", "Designed for everyday wear"],
  },
  {
    id: "01992",
    name: "Forma 02",
    type: "Brushed gold · polarized",
    category: "Sun",
    image: image("D5C887EE-BF28-495A-84E6-C2BE49592857"),
    images: [
      image("D5C887EE-BF28-495A-84E6-C2BE49592857"),
      image("99A5FD71-4E5B-471A-B85E-0FE7E1BABBB7"),
    ],
    tone: "stone",
    description:
      "Light on the face, thoughtful in every detail. Forma 02 pairs a refined metal frame with a softly familiar shape.",
    details: ["Lightweight metal frame", "Polarized lenses", "Adjustable nose pads"],
  },
  {
    id: "02002",
    name: "Sol 03",
    type: "Sculpted acetate",
    category: "Sun",
    image: image("0C558BDB-AD34-45C0-8B54-B0A2FAF6C54E"),
    images: [
      image("0C558BDB-AD34-45C0-8B54-B0A2FAF6C54E"),
      image("5461624D-0526-4C34-A6E8-7A284DAEC93A"),
      image("7662120A-453F-4656-B341-839C351A27D0"),
    ],
    tone: "moss",
    description:
      "A timeless frame with a little more presence. Sol 03 is shaped for slow mornings, bright afternoons, and all the in-between.",
    details: ["Sculpted acetate frame", "UV400 lenses", "Comfort-fit temples"],
  },
  {
    id: "58035",
    name: "Forma 04",
    type: "Optical · considered acetate",
    category: "Optical",
    image: image("63A0F10F-27A2-40BF-897B-9B850EF0C99C"),
    images: [
      image("63A0F10F-27A2-40BF-897B-9B850EF0C99C"),
      image("12DC867F-E527-466E-A037-87666CA00A32"),
      image("79FDBE48-ED2B-46A4-A1A8-655DFADCAA25"),
    ],
    tone: "rose",
    description:
      "An everyday optical frame with clean lines and a comfortable, balanced fit. A quietly distinctive shape, made to feel like your own.",
    details: ["Optical frame", "Clear demo lenses", "Comfort-fit temples"],
  },
];

export function getProduct(id: string) {
  return products.find((product) => product.id === id);
}
