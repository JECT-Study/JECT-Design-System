import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect, useState } from "react";
import { vars } from "tokens";
import { visuallyHidden } from "utils";

import { Skeleton } from "./Skeleton";
import * as styles from "./skeleton.stories.css";
import { Card } from "../Card";
import { Tabs } from "../Tabs";

const meta = {
  title: "Components/Skeleton",
  component: Skeleton,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `데이터를 기다리는 동안 콘텐츠가 표시될 자리를 나타냅니다. 크기와 반응형은 \`className\`으로 지정합니다. \`width\`와 \`height\`는 inline style로 적용되므로 \`className\`에 지정한 동일한 속성보다 우선합니다. 따라서 미디어 쿼리로 크기를 조정하려면 두 prop을 생략합니다. \`radius\`는 실제 요소에 적용된 것과 동일한 토큰을 사용합니다.

루트 요소는 \`aria-hidden="true"\`로 렌더링됩니다. 로딩 영역의 \`aria-busy\`와 \`role="status"\`를 사용하는 안내 요소는 소비처에서 제공합니다. 안내 요소는 로딩이 시작되기 전부터 마운트해 두고 문구만 변경합니다. 모션 감소 설정에서는 shimmer 애니메이션 없이 배경만 표시합니다.`,
      },
    },
  },
  argTypes: {
    width: {
      control: "text",
      description: "숫자는 px로 적용합니다. 문자열은 `160px`처럼 단위를 포함해야 합니다.",
    },
    height: {
      control: "text",
      description: "숫자는 px로 적용합니다. 문자열은 `24px`처럼 단위를 포함해야 합니다.",
    },
    radius: {
      control: "select",
      options: Object.keys(vars.scheme.semantic.radius),
      description: "JDS radius 토큰 키로 적용합니다.",
      table: { defaultValue: { summary: "8" } },
    },
  },
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

function LoadingStatus({ message }: { message: string }) {
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    setAnnouncement(message);
  }, [message]);

  return (
    <p className={visuallyHidden} role='status'>
      {announcement}
    </p>
  );
}

function ProjectSkeleton() {
  return (
    <Card.Root variant='plate' className={styles.projectCard}>
      <Skeleton className={styles.projectImageSkeleton} radius='0' />
      <Card.Content>
        <Card.ContentGroup>
          <div className={styles.titleSlot}>
            <Skeleton className={styles.projectTitleSkeleton} />
          </div>
          <div className={styles.bodyLines}>
            <Skeleton className={styles.bodyLineSkeleton} />
            <Skeleton className={styles.projectBodyLastSkeleton} />
          </div>
        </Card.ContentGroup>
        <div className={styles.projectCaptionSlot}>
          <Skeleton className={styles.projectCaptionSkeleton} />
        </div>
      </Card.Content>
    </Card.Root>
  );
}

function PostSkeleton() {
  return (
    <Card.Root variant='post' layout='horizontal'>
      <Card.Content>
        <Card.ContentGroup>
          <div className={styles.titleSlot}>
            <Skeleton className={styles.postTitleSkeleton} />
          </div>
          <div className={styles.bodyLines}>
            <Skeleton className={styles.bodyLineSkeleton} />
            <Skeleton className={styles.postBodyLastSkeleton} />
          </div>
        </Card.ContentGroup>
        <Card.Meta>
          <div className={styles.metaSlot}>
            <Skeleton className={styles.postAuthorSkeleton} />
          </div>
          <div className={styles.metaSlot}>
            <Skeleton className={styles.postDateSkeleton} />
          </div>
        </Card.Meta>
      </Card.Content>
      <Skeleton className={styles.postThumbnailSkeleton} radius='0' />
    </Card.Root>
  );
}

const BLOG_CATEGORIES = ["전체", "프론트엔드", "백엔드", "기획", "매니지먼트", "디자인"];

function BlogPostsExample() {
  const [category, setCategory] = useState(BLOG_CATEGORIES[0]);

  return (
    <section className={styles.preview}>
      <h2 className={styles.pageTitle}>테크 블로그</h2>
      <LoadingStatus message={`${category} 게시글을 불러오는 중입니다.`} />
      <Tabs.Root
        variant='content'
        value={category}
        onValueChange={setCategory}
        className={styles.categoryTabs}
      >
        <Tabs.List aria-label='게시글 분류'>
          {BLOG_CATEGORIES.map(label => (
            <Tabs.Trigger key={label} value={label}>
              {label}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
        <Tabs.Content value={category} className={styles.posts} aria-busy='true'>
          {[1, 2, 3].map(postNumber => (
            <PostSkeleton key={postNumber} />
          ))}
        </Tabs.Content>
      </Tabs.Root>
    </section>
  );
}

const MEMBER_PLACEHOLDERS = [
  { nameWidth: 56, positionWidth: 96 },
  { nameWidth: 64, positionWidth: 80 },
  { nameWidth: 48, positionWidth: 104 },
  { nameWidth: 72, positionWidth: 88 },
  { nameWidth: 64, positionWidth: 104 },
  { nameWidth: 48, positionWidth: 80 },
  { nameWidth: 72, positionWidth: 96 },
  { nameWidth: 56, positionWidth: 88 },
] as const;

export const Default: Story = {
  args: { width: "160px", height: "24px" },
};

export const ProjectCards: Story = {
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story: "카드 프레임을 유지하고 이미지와 텍스트만 Skeleton으로 표시합니다.",
      },
    },
  },
  render: () => (
    <section className={styles.preview}>
      <h2 className={styles.pageTitle}>프로젝트</h2>
      <LoadingStatus message='프로젝트를 불러오는 중입니다.' />
      <div className={styles.projectGrid} role='region' aria-label='프로젝트 목록' aria-busy='true'>
        {[1, 2, 3, 4].map(projectNumber => (
          <ProjectSkeleton key={projectNumber} />
        ))}
      </div>
    </section>
  ),
};

export const BlogPosts: Story = {
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story: "제목과 분류 탭을 유지하고 게시글 내용만 Skeleton으로 표시합니다.",
      },
    },
  },
  render: () => <BlogPostsExample />,
};

export const Members: Story = {
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story: "프로필은 `radius='max'`, 이름과 역할은 기본 반경을 사용합니다.",
      },
    },
  },
  render: () => (
    <section className={styles.preview}>
      <h2 className={styles.pageTitle}>운영진</h2>
      <LoadingStatus message='운영진을 불러오는 중입니다.' />
      <div className={styles.memberGrid} role='region' aria-label='운영진 목록' aria-busy='true'>
        {MEMBER_PLACEHOLDERS.map(({ nameWidth, positionWidth }) => (
          <div className={styles.member} key={`${nameWidth}-${positionWidth}`}>
            <Skeleton className={styles.memberProfileSkeleton} radius='max' />
            <div className={styles.memberDetails}>
              <div className={styles.nameSlot}>
                <Skeleton className={styles.memberNameSkeleton[nameWidth]} />
              </div>
              <div className={styles.positionSlot}>
                <Skeleton className={styles.memberPositionSkeleton[positionWidth]} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  ),
};
