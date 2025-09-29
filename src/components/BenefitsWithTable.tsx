import Image from "next/image";
import React from "react";
import { Container }  from "@/components/Container";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

interface BenefitsProps {
  imgPos?: "left" | "right";
  data: {
    imgPos?: "left" | "right";
    title: string;
    desc: string;
    image: any;
    bullets: {
      title: string;
      desc: string;
      icon: React.ReactNode;
    }[];
  };
}
export const BenefitsWithTable = (props: Readonly<BenefitsProps>) => {
  const { data } = props;
  return (
      <Container className="flex flex-wrap mb-20 lg:gap-10 lg:flex-nowrap ">
        <div
          className={`flex items-center justify-center w-full lg:w-3/5 ${
            props.imgPos === "right" ? "lg:order-1" : ""
          }`}>
          <div>
            {/* <Image
              src={data.image}
              width={521}
              height={521}
              alt="Benefits"
              className={"object-cover"}
              placeholder="blur"
              blurDataURL={data.image.src}
            /> */}
            <Table className="text-base">
                <TableCaption>Performance Comparison</TableCaption>
                <TableHeader>
                    <TableRow>
                    <TableHead>Metric</TableHead>
                    <TableHead>Spatio</TableHead>
                    <TableHead>Tile38</TableHead>
                    <TableHead>Performance Gain</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    <TableRow>
                    <TableCell>QPS</TableCell>
                    <TableCell>320.18</TableCell>
                    <TableCell>68.89</TableCell>
                    <TableCell className="text-center">4.65x</TableCell>
                    </TableRow>
                </TableBody>
                <TableBody>
                    <TableRow>
                    <TableCell>Average Latency</TableCell>
                    <TableCell>264.82ms</TableCell>
                    <TableCell>1,376.88ms</TableCell>
                    <TableCell className="text-center">5.20x</TableCell>
                    </TableRow>
                </TableBody>
                <TableBody>
                    <TableRow>
                    <TableCell>Median Latency</TableCell>
                    <TableCell>254.94ms</TableCell>
                    <TableCell>696.66ms</TableCell>
                    <TableCell className="text-center">2.72x</TableCell>
                    </TableRow>
                </TableBody>
                <TableBody>
                    <TableRow>
                    <TableCell>P95 Latency</TableCell>
                    <TableCell>451.01ms</TableCell>
                    <TableCell>2,252.80ms</TableCell>
                    <TableCell className="text-center">5.00x</TableCell>
                    </TableRow>
                </TableBody>
                <TableBody>
                    <TableRow>
                    <TableCell>Min Latency</TableCell>
                    <TableCell>18.76ms</TableCell>
                    <TableCell>7.85ms</TableCell>
                    <TableCell className="text-center">-</TableCell>
                    </TableRow>
                </TableBody>
                <TableBody>
                    <TableRow>
                    <TableCell>Max Latency</TableCell>
                    <TableCell>839.51ms</TableCell>
                    <TableCell>41,865.64ms</TableCell>
                    <TableCell className="text-center">-</TableCell>
                    </TableRow>
                </TableBody>
            </Table>
          </div>
        </div>

        <div
          className={`flex flex-wrap items-center w-full lg:w-1/2 ${
            data.imgPos === "right" ? "lg:justify-end" : ""
          }`}>
          <div>
            <div className="flex flex-col w-full mt-4">
              <h3 className="max-w-2xl mt-3 text-3xl font-bold leading-snug tracking-tight text-gray-800 lg:leading-tight lg:text-4xl dark:text-white">
                {data.title}
              </h3>

              <p className="max-w-2xl py-4 text-lg leading-normal text-gray-500 lg:text-xl xl:text-xl dark:text-gray-300">
                {data.desc}
              </p>
            </div>

            <div className="w-full mt-5">
              {data.bullets.map((item, index) => (
                <Benefit key={index} title={item.title} icon={item.icon}>
                  {item.desc}
                </Benefit>
              ))}
            </div>
          </div>
        </div>
      </Container>
  );
};

function Benefit(props: any) {
  return (
      <div className="flex items-start mt-8 space-x-3">
        <div className="flex items-center justify-center flex-shrink-0 mt-1 bg-indigo-500 rounded-md w-11 h-11 ">
          {React.cloneElement(props.icon, {
            className: "w-7 h-7 text-indigo-50",
          })}
        </div>
        <div>
          <h4 className="text-xl font-medium text-gray-800 dark:text-gray-200">
            {props.title}
          </h4>
          <p className="mt-1 text-gray-500 dark:text-gray-400">
            {props.children}
          </p>
        </div>
      </div>
  );
}
