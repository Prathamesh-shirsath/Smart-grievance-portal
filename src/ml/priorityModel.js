import * as tf from "@tensorflow/tfjs";
import { trainingData } from "./trainingData";

let model;

const vocabulary = [
    "broken",
    "fan",
    "water",
    "washroom",
    "light",
    "wifi",
    "projector",
    "mess",
    "food",
    "window",
    "books",
    "library",
    "stairs",
    "curtain",
];

function textToVector(text) {
    const lower =
        text.toLowerCase();

    return vocabulary.map(
        (word) =>
            lower.includes(
                word
            )
                ? 1
                : 0
    );
}

export async function trainModel() {
    const xs =
        tf.tensor2d(
            trainingData.map(
                (item) =>
                    textToVector(
                        item.text
                    )
            )
        );

    const ys =
        tf.tensor2d(
            trainingData.map(
                (item) => {
                    if (
                        item.label ===
                        2
                    )
                        return [0, 0, 1];

                    if (
                        item.label ===
                        1
                    )
                        return [0, 1, 0];

                    return [1, 0, 0];
                }
            )
        );

    model =
        tf.sequential();

    model.add(
        tf.layers.dense({
            units: 16,
            activation:
                "relu",
            inputShape: [
                vocabulary.length,
            ],
        })
    );

    model.add(
        tf.layers.dense({
            units: 3,
            activation:
                "softmax",
        })
    );

    model.compile({
        optimizer:
            "adam",
        loss:
            "categoricalCrossentropy",
        metrics:
            ["accuracy"],
    });

    await model.fit(
        xs,
        ys,
        {
            epochs: 50,
        }
    );
}

export function predictPriority(
    text
) {
    const tensor =
        tf.tensor2d([
            textToVector(
                text
            ),
        ]);

    const prediction =
        model.predict(
            tensor
        );

    const result =
        prediction
            .argMax(1)
            .dataSync()[0];

    if (result === 2)
        return "Urgent";

    if (result === 1)
        return "Medium";

    return "Not Urgent";
}