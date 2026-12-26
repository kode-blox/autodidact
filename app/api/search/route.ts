/*
 * Copyright 2026 Sayak Mukhopadhyay
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     https://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import { createFromSource } from 'fumadocs-core/search/server';
import { getCoursePublication, isCourseReloadEnabled } from '@/lib/content/library';

const search = createFromSource(async () => {
  return (await getCoursePublication()).source;
});

export async function GET(request: Request) {
  const response = await search.GET(request);
  if (isCourseReloadEnabled()) {
    response.headers.set('Cache-Control', 'no-store');
  }
  return response;
}
