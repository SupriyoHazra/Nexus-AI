import faiss
import numpy as np


def build_index(embeddings):

    dimension = embeddings.shape[1]

    index = faiss.IndexFlatL2(dimension)

    index.add(np.array(embeddings))

    return index


def search(index, embeddings, query_embedding, top_k=3):

    distances, indices = index.search(
        np.array([query_embedding]),
        top_k
    )

    results = []

    for i in indices[0]:
        results.append(i)

    return results